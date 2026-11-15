import express from 'express';
import multer from 'multer';
import path from 'node:path';
import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import { createServer as createViteServer } from 'vite';
import {
  appendLog,
  buildAdminData,
  buildPublicData,
  ensureStorageReady,
  readDb,
  saveDb,
  UPLOADS_DIR,
} from './server/store.ts';
import {
  createSessionToken,
  extractTokenFromRequest,
  hashSecret,
  requireAdmin,
  revokeTokenPayload,
  verifySecret,
  verifySessionToken,
  type AuthenticatedRequest,
} from './server/auth.ts';
import type { MediaAsset, TeamMember } from './src/types/cms.ts';

const ALLOWED_IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);
const ALLOWED_VIDEO_EXTS = new Set(['.mp4', '.webm', '.mov']);

const storage = multer.diskStorage({
  destination: async (_req, _file, cb) => {
    await ensureStorageReady();
    cb(null, UPLOADS_DIR);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const safeBase = path
      .basename(file.originalname, ext)
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .slice(0, 40);
    const id = crypto.randomBytes(6).toString('hex');
    cb(null, `${Date.now()}-${id}-${safeBase}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (ALLOWED_IMAGE_EXTS.has(ext) || ALLOWED_VIDEO_EXTS.has(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Unsupported file type. Allowed: JPG, PNG, WEBP, GIF, MP4, WEBM, MOV.'));
    }
  },
});

function sanitizeStr(val: unknown, maxLen = 5000): string {
  if (typeof val !== 'string') return '';
  return val.slice(0, maxLen);
}

async function startServer() {
  await ensureStorageReady();
  await readDb();

  const app = express();
  app.use(express.json({ limit: '4mb' }));

  // Serve uploaded files and generated editorial images statically in both dev and prod
  app.use('/uploads', express.static(UPLOADS_DIR));
  app.use(
    '/src/assets/images',
    express.static(path.resolve('src/assets/images'))
  );

  // ---------------- AUTH ROUTES ----------------
  app.get('/api/auth/status', async (req, res) => {
    const db = await readDb();
    const needsInitialSetup = db.adminUsers.length === 0;
    const token = extractTokenFromRequest(req);
    const payload = token ? await verifySessionToken(token) : null;
    res.json({
      needsInitialSetup,
      authenticated: Boolean(payload),
      admin: payload
        ? { id: payload.sub, email: payload.email, name: payload.name }
        : null,
    });
  });

  app.post('/api/auth/setup', async (req, res) => {
    const db = await readDb();
    if (db.adminUsers.length > 0) {
      return res.status(403).json({
        error: 'Administrator account already configured. Public registration is disabled.',
      });
    }
    const name = sanitizeStr(req.body?.name, 120).trim();
    const email = sanitizeStr(req.body?.email, 160).trim().toLowerCase();
    const password = sanitizeStr(req.body?.password, 200);
    const recoveryPhrase = sanitizeStr(req.body?.recoveryPhrase, 200).trim();

    if (!name || !email || !email.includes('@')) {
      return res.status(400).json({ error: 'Valid name and email are required.' });
    }
    if (password.length < 8) {
      return res.status(400).json({ error: 'Password must be at least 8 characters.' });
    }
    if (recoveryPhrase.length < 6) {
      return res.status(400).json({ error: 'Recovery passphrase must be at least 6 characters.' });
    }

    const pw = hashSecret(password);
    const rec = hashSecret(recoveryPhrase);
    const adminUser = {
      id: `admin-${Date.now()}`,
      name,
      email,
      passwordHash: pw.hash,
      passwordSalt: pw.salt,
      recoveryHash: rec.hash,
      recoverySalt: rec.salt,
      createdAt: new Date().toISOString(),
    };
    db.adminUsers.push(adminUser);
    appendLog(db, 'Admin Initialized', `Primary administrator configured (${email}).`);
    await saveDb(db);

    const token = await createSessionToken(adminUser);
    res.cookie('ppf_admin_token', token, {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 1000 * 60 * 60 * 12,
    });
    res.json({
      token,
      admin: { id: adminUser.id, email: adminUser.email, name: adminUser.name },
    });
  });

  app.post('/api/auth/login', async (req, res) => {
    const db = await readDb();
    if (db.adminUsers.length === 0) {
      return res.status(400).json({
        error: 'No administrator exists yet. Complete initial administrator setup first.',
      });
    }
    const email = sanitizeStr(req.body?.email, 160).trim().toLowerCase();
    const password = sanitizeStr(req.body?.password, 200);

    const user = db.adminUsers.find((u) => u.email === email);
    if (!user || !verifySecret(password, user.passwordHash, user.passwordSalt)) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const token = await createSessionToken(user);
    res.cookie('ppf_admin_token', token, {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 1000 * 60 * 60 * 12,
    });
    res.json({
      token,
      admin: { id: user.id, email: user.email, name: user.name },
    });
  });

  app.post('/api/auth/recover', async (req, res) => {
    const db = await readDb();
    const email = sanitizeStr(req.body?.email, 160).trim().toLowerCase();
    const recoveryPhrase = sanitizeStr(req.body?.recoveryPhrase, 200).trim();
    const newPassword = sanitizeStr(req.body?.newPassword, 200);

    if (newPassword.length < 8) {
      return res.status(400).json({ error: 'New password must be at least 8 characters.' });
    }

    const user = db.adminUsers.find((u) => u.email === email);
    if (!user || !verifySecret(recoveryPhrase, user.recoveryHash, user.recoverySalt)) {
      return res.status(401).json({ error: 'Email or recovery passphrase did not match.' });
    }

    const pw = hashSecret(newPassword);
    user.passwordHash = pw.hash;
    user.passwordSalt = pw.salt;
    appendLog(db, 'Password Reset', `Administrator password updated via recovery (${email}).`);
    await saveDb(db);

    const token = await createSessionToken(user);
    res.cookie('ppf_admin_token', token, {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 1000 * 60 * 60 * 12,
    });
    res.json({
      token,
      admin: { id: user.id, email: user.email, name: user.name },
    });
  });

  app.post('/api/auth/logout', async (req, res) => {
    const token = extractTokenFromRequest(req);
    if (token) {
      const payload = await verifySessionToken(token);
      revokeTokenPayload(payload);
    }
    res.clearCookie('ppf_admin_token');
    res.json({ ok: true });
  });

  // ---------------- PUBLIC READ ROUTE ----------------
  app.get('/api/public/bootstrap', async (_req, res) => {
    const db = await readDb();
    res.json(buildPublicData(db));
  });

  // ---------------- PROTECTED ADMIN ROUTES ----------------
  app.get(
    '/api/admin/bootstrap',
    requireAdmin,
    async (_req: AuthenticatedRequest, res) => {
      const db = await readDb();
      res.json(buildAdminData(db));
    }
  );

  app.put(
    '/api/admin/site-settings',
    requireAdmin,
    async (req: AuthenticatedRequest, res) => {
      const db = await readDb();
      const body = req.body ?? {};
      db.siteSettings = {
        ...db.siteSettings,
        siteTitle: sanitizeStr(body.siteTitle, 180) || db.siteSettings.siteTitle,
        siteTagline: sanitizeStr(body.siteTagline, 200),
        logoUrl: sanitizeStr(body.logoUrl, 500),
        faviconUrl: sanitizeStr(body.faviconUrl, 500),
        footerDescription: sanitizeStr(body.footerDescription, 1000),
        disclaimer: sanitizeStr(body.disclaimer, 1000),
        locationText: sanitizeStr(body.locationText, 200),
        contactEmail: sanitizeStr(body.contactEmail, 160),
        contactPhone: sanitizeStr(body.contactPhone, 60),
        contactAddress: sanitizeStr(body.contactAddress, 300),
        socialLinks: {
          instagram: sanitizeStr(body.socialLinks?.instagram, 300),
          facebook: sanitizeStr(body.socialLinks?.facebook, 300),
          youtube: sanitizeStr(body.socialLinks?.youtube, 300),
          website: sanitizeStr(body.socialLinks?.website, 300),
        },
        seoTitle: sanitizeStr(body.seoTitle, 180),
        seoDescription: sanitizeStr(body.seoDescription, 400),
        copyrightText: sanitizeStr(body.copyrightText, 250),
      };
      appendLog(db, 'Settings Updated', 'Website settings and contact metadata saved.');
      await saveDb(db);
      res.json(buildAdminData(db));
    }
  );

  app.put(
    '/api/admin/ngo-profile',
    requireAdmin,
    async (req: AuthenticatedRequest, res) => {
      const db = await readDb();
      const body = req.body ?? {};
      db.ngoProfile = {
        ...db.ngoProfile,
        name: sanitizeStr(body.name, 160) || db.ngoProfile.name,
        establishedYear: sanitizeStr(body.establishedYear, 40),
        establishedNote: sanitizeStr(body.establishedNote, 200),
        location: sanitizeStr(body.location, 200),
        focusSummary: sanitizeStr(body.focusSummary, 250),
        introduction: sanitizeStr(body.introduction, 4000),
        missionStatement: sanitizeStr(body.missionStatement, 1000),
        storyHeading: sanitizeStr(body.storyHeading, 200),
        storyContent: sanitizeStr(body.storyContent, 5000),
        storyNote: sanitizeStr(body.storyNote, 400),
        environmentNote: sanitizeStr(body.environmentNote, 2000),
        heroImageId: body.heroImageId || null,
        storyImageId: body.storyImageId || null,
        areasOfWork: Array.isArray(body.areasOfWork)
          ? body.areasOfWork.slice(0, 12)
          : db.ngoProfile.areasOfWork,
        workingProcess: Array.isArray(body.workingProcess)
          ? body.workingProcess.slice(0, 12)
          : db.ngoProfile.workingProcess,
        workingProcessDisclaimer: sanitizeStr(body.workingProcessDisclaimer, 400),
        verifiedStats: Array.isArray(body.verifiedStats)
          ? body.verifiedStats.slice(0, 8)
          : db.ngoProfile.verifiedStats,
      };
      appendLog(db, 'NGO Profile Updated', 'Updated foundation overview, story, and process steps.');
      await saveDb(db);
      res.json(buildAdminData(db));
    }
  );

  app.put(
    '/api/admin/founder-profile',
    requireAdmin,
    async (req: AuthenticatedRequest, res) => {
      const db = await readDb();
      const body = req.body ?? {};
      db.founderProfile = {
        name: sanitizeStr(body.name, 160),
        nameNote: sanitizeStr(body.nameNote, 250),
        role: sanitizeStr(body.role, 120),
        imageId: body.imageId || null,
        biography: sanitizeStr(body.biography, 4000),
        motivation: sanitizeStr(body.motivation, 4000),
        contributions: sanitizeStr(body.contributions, 4000),
      };
      appendLog(db, 'Founder Profile Updated', `Updated profile for ${db.founderProfile.name}.`);
      await saveDb(db);
      res.json(buildAdminData(db));
    }
  );

  app.put(
    '/api/admin/page-sections',
    requireAdmin,
    async (req: AuthenticatedRequest, res) => {
      const db = await readDb();
      if (Array.isArray(req.body?.sections)) {
        db.pageSections = req.body.sections.map((s: any, idx: number) => ({
          id: sanitizeStr(s.id, 60),
          key: s.key,
          label: sanitizeStr(s.label, 120),
          kicker: sanitizeStr(s.kicker, 120),
          heading: sanitizeStr(s.heading, 240),
          subheading: sanitizeStr(s.subheading, 240),
          description: sanitizeStr(s.description, 2000),
          primaryButtonText: sanitizeStr(s.primaryButtonText, 80),
          primaryButtonLink: sanitizeStr(s.primaryButtonLink, 200),
          secondaryButtonText: sanitizeStr(s.secondaryButtonText, 80),
          secondaryButtonLink: sanitizeStr(s.secondaryButtonLink, 200),
          imageId: s.imageId || null,
          layout: s.layout || 'default',
          isEnabled: Boolean(s.isEnabled),
          displayOrder: idx + 1,
        }));
      }
      if (Array.isArray(req.body?.customBlocks)) {
        db.customBlocks = req.body.customBlocks;
      }
      appendLog(db, 'Page Sections Saved', 'Homepage section order, copy, and visibility updated.');
      await saveDb(db);
      res.json(buildAdminData(db));
    }
  );

  app.put(
    '/api/admin/journey/:dayNumber',
    requireAdmin,
    async (req: AuthenticatedRequest, res) => {
      const dayNum = Number(req.params.dayNumber);
      const db = await readDb();
      const idx = db.journeyDays.findIndex((d) => d.dayNumber === dayNum);
      if (idx === -1) {
        return res.status(404).json({ error: 'Journey day not found.' });
      }
      const b = req.body ?? {};
      db.journeyDays[idx] = {
        ...db.journeyDays[idx],
        title: sanitizeStr(b.title, 200) || db.journeyDays[idx].title,
        date: sanitizeStr(b.date, 100),
        location: sanitizeStr(b.location, 180),
        introduction: sanitizeStr(b.introduction, 2000),
        experience: sanitizeStr(b.experience, 8000),
        imagePosition: b.imagePosition === 'left' ? 'left' : 'right',
        galleryLayout: ['masonry', 'two-column', 'full-width', 'portrait', 'featured'].includes(
          b.galleryLayout
        )
          ? b.galleryLayout
          : 'masonry',
        featuredImageId: b.featuredImageId || null,
        observations: sanitizeStr(b.observations, 3000),
        learnings: sanitizeStr(b.learnings, 3000),
        managementConcepts: sanitizeStr(b.managementConcepts, 3000),
        reflection: sanitizeStr(b.reflection, 4000),
        isPlaceholder: Boolean(b.isPlaceholder),
        isPublished: Boolean(b.isPublished),
        updatedAt: new Date().toISOString(),
      };
      appendLog(
        db,
        'Journey Day Updated',
        `Day 0${dayNum} (${db.journeyDays[idx].isPublished ? 'Published' : 'Draft'}).`
      );
      await saveDb(db);
      res.json(buildAdminData(db));
    }
  );

  app.put(
    '/api/admin/project-doc',
    requireAdmin,
    async (req: AuthenticatedRequest, res) => {
      const db = await readDb();
      const b = req.body ?? {};
      db.projectDoc = {
        collegeName: sanitizeStr(b.collegeName, 200),
        courseName: sanitizeStr(b.courseName, 200),
        studentNames: sanitizeStr(b.studentNames, 500),
        studentImageId: b.studentImageId ? sanitizeStr(b.studentImageId, 120) : null,
        facultyCoordinator: sanitizeStr(b.facultyCoordinator, 200),
        projectDuration: sanitizeStr(b.projectDuration, 160),
        submissionDate: sanitizeStr(b.submissionDate, 120),
        sections: Array.isArray(b.sections) ? b.sections : db.projectDoc.sections,
      };
      appendLog(db, 'Documentation Updated', 'Academic project documentation saved.');
      await saveDb(db);
      res.json(buildAdminData(db));
    }
  );

  // ---------------- MEDIA UPLOAD & MANAGEMENT ----------------
  app.post(
    '/api/admin/media/upload',
    requireAdmin,
    upload.array('files', 12),
    async (req: AuthenticatedRequest, res) => {
      const files = req.files as Express.Multer.File[] | undefined;
      if (!files || files.length === 0) {
        return res.status(400).json({ error: 'No files uploaded.' });
      }
      const db = await readDb();
      const maxOrder = db.mediaAssets.reduce(
        (acc, m) => Math.max(acc, m.displayOrder),
        0
      );
      const dayVal = req.body?.journeyDay ? Number(req.body.journeyDay) : null;
      const category = sanitizeStr(req.body?.category, 80) || 'NGO Activities';
      const isPublished = req.body?.isPublished !== 'false';

      const createdAssets: MediaAsset[] = files.map((file, i) => {
        const ext = path.extname(file.originalname).toLowerCase();
        const isVideo = ALLOWED_VIDEO_EXTS.has(ext);
        const baseName = path
          .basename(file.originalname, ext)
          .replace(/[-_]/g, ' ');
        return {
          id: `media-${Date.now()}-${i}-${crypto.randomBytes(3).toString('hex')}`,
          filePath: `/uploads/${file.filename}`,
          mediaType: isVideo ? 'video' : 'image',
          videoSource: isVideo ? 'upload' : undefined,
          thumbnailPath: isVideo ? '' : undefined,
          title: baseName || 'Field Upload',
          caption: '',
          altText: baseName || 'Documented field media',
          description: '',
          category,
          journeyDay: dayVal && dayVal >= 1 && dayVal <= 7 ? dayVal : null,
          dateLabel: '',
          isPlaceholder: false,
          aspectRatio: isVideo ? '16:9' : 'original',
          objectPosition: 'center',
          focalX: 50,
          focalY: 50,
          objectFit: 'cover',
          zoom: 1,
          cornerRadius: 'rounded',
          displayOrder: maxOrder + i + 1,
          isFeatured: false,
          isPublished,
          createdAt: new Date().toISOString(),
        };
      });

      db.mediaAssets.push(...createdAssets);
      appendLog(db, 'Media Uploaded', `Uploaded ${createdAssets.length} file(s) to library.`);
      await saveDb(db);
      res.json({ created: createdAssets, data: buildAdminData(db) });
    }
  );

  app.post(
    '/api/admin/media/external',
    requireAdmin,
    async (req: AuthenticatedRequest, res) => {
      const db = await readDb();
      const b = req.body ?? {};
      const filePath = sanitizeStr(b.filePath, 1000).trim();
      if (!filePath || !/^https?:\/\//i.test(filePath)) {
        return res.status(400).json({ error: 'Valid http/https URL is required.' });
      }
      const maxOrder = db.mediaAssets.reduce(
        (acc, m) => Math.max(acc, m.displayOrder),
        0
      );
      const asset: MediaAsset = {
        id: `media-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
        filePath,
        mediaType: b.mediaType === 'image' ? 'image' : 'video',
        videoSource: b.videoSource || 'youtube',
        thumbnailPath: sanitizeStr(b.thumbnailPath, 500),
        duration: sanitizeStr(b.duration, 40),
        title: sanitizeStr(b.title, 180) || 'Field Documentary Video',
        caption: sanitizeStr(b.caption, 400),
        altText: sanitizeStr(b.altText, 240) || 'Field video',
        description: sanitizeStr(b.description, 2000),
        category: sanitizeStr(b.category, 80) || 'Project Moments',
        journeyDay: b.journeyDay ? Number(b.journeyDay) : null,
        dateLabel: sanitizeStr(b.dateLabel, 80),
        isPlaceholder: false,
        aspectRatio: b.aspectRatio || '16:9',
        objectPosition: 'center',
        focalX: 50,
        focalY: 50,
        objectFit: 'cover',
        zoom: 1,
        cornerRadius: 'rounded',
        displayOrder: maxOrder + 1,
        isFeatured: Boolean(b.isFeatured),
        isPublished: b.isPublished !== false,
        createdAt: new Date().toISOString(),
      };
      db.mediaAssets.push(asset);
      appendLog(db, 'Video Added', `Added external video "${asset.title}".`);
      await saveDb(db);
      res.json(buildAdminData(db));
    }
  );

  app.put(
    '/api/admin/media/reorder',
    requireAdmin,
    async (req: AuthenticatedRequest, res) => {
      const ids: unknown = req.body?.orderedIds;
      if (!Array.isArray(ids)) {
        return res.status(400).json({ error: 'orderedIds array required.' });
      }
      const db = await readDb();
      const orderMap = new Map<string, number>();
      ids.forEach((id, i) => {
        if (typeof id === 'string') orderMap.set(id, i + 1);
      });
      db.mediaAssets.forEach((m) => {
        const next = orderMap.get(m.id);
        if (next !== undefined) m.displayOrder = next;
      });
      appendLog(db, 'Media Reordered', 'Updated media display sequence.');
      await saveDb(db);
      res.json(buildAdminData(db));
    }
  );

  app.put(
    '/api/admin/media/:id',
    requireAdmin,
    async (req: AuthenticatedRequest, res) => {
      const db = await readDb();
      const idx = db.mediaAssets.findIndex((m) => m.id === req.params.id);
      if (idx === -1) {
        return res.status(404).json({ error: 'Media asset not found.' });
      }
      const b = req.body ?? {};
      const existing = db.mediaAssets[idx];
      db.mediaAssets[idx] = {
        ...existing,
        filePath:
          typeof b.filePath === 'string' && b.filePath.trim()
            ? sanitizeStr(b.filePath, 1000)
            : existing.filePath,
        videoSource: b.videoSource ?? existing.videoSource,
        thumbnailPath:
          b.thumbnailPath !== undefined
            ? sanitizeStr(b.thumbnailPath, 600)
            : existing.thumbnailPath,
        duration:
          b.duration !== undefined
            ? sanitizeStr(b.duration, 40)
            : existing.duration,
        title: sanitizeStr(b.title, 180) || existing.title,
        caption: sanitizeStr(b.caption, 400),
        altText: sanitizeStr(b.altText, 240),
        description: sanitizeStr(b.description, 2000),
        category: sanitizeStr(b.category, 80) || existing.category,
        journeyDay:
          b.journeyDay === null || b.journeyDay === ''
            ? null
            : Number(b.journeyDay),
        dateLabel: sanitizeStr(b.dateLabel, 80),
        isPlaceholder:
          typeof b.isPlaceholder === 'boolean'
            ? b.isPlaceholder
            : existing.isPlaceholder,
        aspectRatio: b.aspectRatio || existing.aspectRatio,
        objectPosition: b.objectPosition || existing.objectPosition,
        focalX:
          typeof b.focalX === 'number'
            ? Math.min(100, Math.max(0, b.focalX))
            : existing.focalX,
        focalY:
          typeof b.focalY === 'number'
            ? Math.min(100, Math.max(0, b.focalY))
            : existing.focalY,
        objectFit: b.objectFit === 'contain' ? 'contain' : 'cover',
        zoom:
          typeof b.zoom === 'number'
            ? Math.min(2.5, Math.max(1, b.zoom))
            : existing.zoom,
        cornerRadius: b.cornerRadius || existing.cornerRadius,
        isFeatured: Boolean(b.isFeatured),
        isPublished: Boolean(b.isPublished),
      };
      appendLog(db, 'Media Updated', `Updated framing & metadata for "${db.mediaAssets[idx].title}".`);
      await saveDb(db);
      res.json(buildAdminData(db));
    }
  );

  app.post(
    '/api/admin/media/:id/replace',
    requireAdmin,
    upload.single('file'),
    async (req: AuthenticatedRequest, res) => {
      const file = req.file;
      if (!file) {
        return res.status(400).json({ error: 'Replacement file required.' });
      }
      const db = await readDb();
      const idx = db.mediaAssets.findIndex((m) => m.id === req.params.id);
      if (idx === -1) {
        return res.status(404).json({ error: 'Media asset not found.' });
      }
      const oldPath = db.mediaAssets[idx].filePath;
      if (oldPath.startsWith('/uploads/')) {
        const diskPath = path.join(UPLOADS_DIR, path.basename(oldPath));
        await fs.unlink(diskPath).catch(() => undefined);
      }
      const ext = path.extname(file.originalname).toLowerCase();
      const isVideo = ALLOWED_VIDEO_EXTS.has(ext);
      db.mediaAssets[idx] = {
        ...db.mediaAssets[idx],
        filePath: `/uploads/${file.filename}`,
        mediaType: isVideo ? 'video' : 'image',
        videoSource: isVideo ? 'upload' : undefined,
        isPlaceholder: false,
      };
      appendLog(db, 'Media Replaced', `Replaced source file for "${db.mediaAssets[idx].title}".`);
      await saveDb(db);
      res.json(buildAdminData(db));
    }
  );

  app.delete(
    '/api/admin/media/:id',
    requireAdmin,
    async (req: AuthenticatedRequest, res) => {
      const db = await readDb();
      const idx = db.mediaAssets.findIndex((m) => m.id === req.params.id);
      if (idx === -1) {
        return res.status(404).json({ error: 'Media asset not found.' });
      }
      const target = db.mediaAssets[idx];
      if (target.filePath.startsWith('/uploads/')) {
        const diskPath = path.join(UPLOADS_DIR, path.basename(target.filePath));
        await fs.unlink(diskPath).catch(() => undefined);
      }
      db.mediaAssets.splice(idx, 1);
      appendLog(db, 'Media Deleted', `Removed "${target.title}".`);
      await saveDb(db);
      res.json(buildAdminData(db));
    }
  );

  // ---------------- CATEGORIES ----------------
  app.post(
    '/api/admin/categories',
    requireAdmin,
    async (req: AuthenticatedRequest, res) => {
      const name = sanitizeStr(req.body?.name, 60).trim();
      if (!name) return res.status(400).json({ error: 'Category name required.' });
      const db = await readDb();
      if (!db.galleryCategories.includes(name)) {
        db.galleryCategories.push(name);
        appendLog(db, 'Category Created', `Added gallery category "${name}".`);
        await saveDb(db);
      }
      res.json(buildAdminData(db));
    }
  );

  app.delete(
    '/api/admin/categories/:name',
    requireAdmin,
    async (req: AuthenticatedRequest, res) => {
      const name = decodeURIComponent(req.params.name);
      const db = await readDb();
      db.galleryCategories = db.galleryCategories.filter((c) => c !== name);
      appendLog(db, 'Category Removed', `Removed gallery category "${name}".`);
      await saveDb(db);
      res.json(buildAdminData(db));
    }
  );

  // ---------------- TEAM MANAGEMENT ----------------
  app.post(
    '/api/admin/team',
    requireAdmin,
    async (req: AuthenticatedRequest, res) => {
      const db = await readDb();
      const b = req.body ?? {};
      const name = sanitizeStr(b.name, 120).trim();
      if (!name) return res.status(400).json({ error: 'Name is required.' });
      const maxOrder = db.teamMembers.reduce(
        (acc, t) => Math.max(acc, t.displayOrder),
        0
      );
      const member: TeamMember = {
        id: `team-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
        name,
        designation: sanitizeStr(b.designation, 120),
        group: ['founder', 'ngo', 'student'].includes(b.group) ? b.group : 'student',
        bio: sanitizeStr(b.bio, 1200),
        responsibility: sanitizeStr(b.responsibility, 200),
        imageId: b.imageId || null,
        displayOrder: maxOrder + 1,
        isPublished: b.isPublished !== false,
      };
      db.teamMembers.push(member);
      appendLog(db, 'Team Member Added', `Added ${member.name}.`);
      await saveDb(db);
      res.json(buildAdminData(db));
    }
  );

  app.put(
    '/api/admin/team/reorder',
    requireAdmin,
    async (req: AuthenticatedRequest, res) => {
      const ids: unknown = req.body?.orderedIds;
      if (!Array.isArray(ids)) {
        return res.status(400).json({ error: 'orderedIds array required.' });
      }
      const db = await readDb();
      const orderMap = new Map<string, number>();
      ids.forEach((id, i) => {
        if (typeof id === 'string') orderMap.set(id, i + 1);
      });
      db.teamMembers.forEach((m) => {
        const next = orderMap.get(m.id);
        if (next !== undefined) m.displayOrder = next;
      });
      await saveDb(db);
      res.json(buildAdminData(db));
    }
  );

  app.put(
    '/api/admin/team/:id',
    requireAdmin,
    async (req: AuthenticatedRequest, res) => {
      const db = await readDb();
      const idx = db.teamMembers.findIndex((t) => t.id === req.params.id);
      if (idx === -1) {
        return res.status(404).json({ error: 'Team member not found.' });
      }
      const b = req.body ?? {};
      db.teamMembers[idx] = {
        ...db.teamMembers[idx],
        name: sanitizeStr(b.name, 120) || db.teamMembers[idx].name,
        designation: sanitizeStr(b.designation, 120),
        group: ['founder', 'ngo', 'student'].includes(b.group)
          ? b.group
          : db.teamMembers[idx].group,
        bio: sanitizeStr(b.bio, 1200),
        responsibility: sanitizeStr(b.responsibility, 200),
        imageId: b.imageId || null,
        isPublished: Boolean(b.isPublished),
      };
      appendLog(db, 'Team Member Updated', `Updated ${db.teamMembers[idx].name}.`);
      await saveDb(db);
      res.json(buildAdminData(db));
    }
  );

  app.delete(
    '/api/admin/team/:id',
    requireAdmin,
    async (req: AuthenticatedRequest, res) => {
      const db = await readDb();
      const target = db.teamMembers.find((t) => t.id === req.params.id);
      db.teamMembers = db.teamMembers.filter((t) => t.id !== req.params.id);
      if (target) {
        appendLog(db, 'Team Member Deleted', `Removed ${target.name}.`);
      }
      await saveDb(db);
      res.json(buildAdminData(db));
    }
  );

  // Error handler for multer & upload validation
  app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    if (err) {
      return res.status(400).json({ error: err.message || 'Request error' });
    }
  });

  // Vite / static SPA serving
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve('dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(3000, '0.0.0.0', () => {
    console.log("People's Peace Foundation documentary CMS running on http://0.0.0.0:3000");
  });
}

startServer();
