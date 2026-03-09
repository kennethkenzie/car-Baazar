import { Router } from 'express';
import {
  createArticle,
  deleteArticle,
  getArticle,
  listArticles,
  updateArticle,
} from '../controllers/ArticleController';
import { protect } from '../middlewares/auth';
import { articleValidator } from '../middlewares/articleValidator';
import { permit } from '../middlewares/role';
import { upload } from '../middlewares/upload';

const router = Router();

router.get('/', listArticles);
router.get('/:slug', getArticle);

router.use(protect);
router.use(permit(['ADMIN']));

router.post('/', upload.single('coverImage'), articleValidator, createArticle);
router.put('/:slug', upload.single('coverImage'), articleValidator, updateArticle);
router.delete('/:slug', deleteArticle);

export default router;
