import express from 'express';
const router = express.Router();
import {createShortCode,redirect,urlAnalytics} from '../controllers/urlControllers.js'

router.post('/shorten', createShortCode);
router.get('/redirect/:shortcode', redirect);
router.get('/analytics/:shortcode', urlAnalytics);
export default router;