import { Request, Response } from 'express';
import slugify from 'slugify';
import { uploadImage, deleteImageByUrl } from '../services/cloudinary';
import { paginate } from '../utils/pagination';
import { supabase } from '../lib/supabase';

export const listArticles = async (req: Request, res: Response) => {
  const { page = '1', per_page = '12', category } = req.query as Record<string, string>;
  const currentPage = Math.max(1, Number(page));
  const take = Math.max(1, Number(per_page));
  const skip = (currentPage - 1) * take;

  let categoryId: number | null = null;
  if (category) {
    const { data: cat, error: catError } = await supabase
      .from('Category')
      .select('id')
      .eq('slug', category)
      .maybeSingle();
    if (catError) throw catError;
    if (!cat) return res.json({ data: [], meta: paginate(0, currentPage, take) });
    categoryId = cat.id;
  }

  let query = supabase.from('Article').select('*', { count: 'exact' }).order('publishedAt', { ascending: false });
  if (categoryId) query = query.eq('categoryId', categoryId);

  const { data: articles, error, count } = await query.range(skip, skip + take - 1);
  if (error) throw error;

  const categoryIds = Array.from(new Set((articles ?? []).map((a) => a.categoryId)));
  const { data: categories, error: categoriesError } = categoryIds.length
    ? await supabase.from('Category').select('*').in('id', categoryIds)
    : { data: [], error: null as any };
  if (categoriesError) throw categoriesError;
  const categoryById = new Map((categories ?? []).map((c: any) => [c.id, c]));

  return res.json({
    data: (articles ?? []).map((a) => ({ ...a, category: categoryById.get(a.categoryId) ?? null })),
    meta: paginate(count ?? 0, currentPage, take),
  });
};

export const getArticle = async (req: Request, res: Response) => {
  const { data: article, error } = await supabase.from('Article').select('*').eq('slug', req.params.slug).maybeSingle();
  if (error) throw error;

  if (!article) return res.status(404).json({ message: 'Not found' });
  const { data: category, error: categoryError } = await supabase
    .from('Category')
    .select('*')
    .eq('id', article.categoryId)
    .maybeSingle();
  if (categoryError) throw categoryError;
  return res.json({ ...article, category });
};

export const createArticle = async (req: Request, res: Response) => {
  const { title, content, categorySlug, metaTitle, metaDescription } = req.body;
  const { data: category, error: categoryError } = await supabase
    .from('Category')
    .select('*')
    .eq('slug', categorySlug)
    .maybeSingle();
  if (categoryError) throw categoryError;
  if (!category) return res.status(400).json({ message: 'Category not found' });

  let coverImageUrl = req.body.coverImageUrl;
  if ((req as any).file) {
    coverImageUrl = await uploadImage((req as any).file, 'marketplace/articles');
  }

  const { data: article, error } = await supabase
    .from('Article')
    .insert({
      title,
      slug: slugify(title, { lower: true, strict: true }),
      content,
      coverImageUrl,
      metaTitle,
      metaDescription,
      publishedAt: new Date().toISOString(),
      categoryId: category.id,
    })
    .select('*')
    .single();
  if (error) throw error;

  return res.status(201).json(article);
};

export const updateArticle = async (req: Request, res: Response) => {
  const { data: existing, error: existingError } = await supabase
    .from('Article')
    .select('*')
    .eq('slug', req.params.slug)
    .maybeSingle();
  if (existingError) throw existingError;
  if (!existing) return res.status(404).json({ message: 'Not found' });

  const data = { ...req.body };
  if (data.title) data.slug = slugify(data.title, { lower: true, strict: true });

  if ((req as any).file) {
    if (existing.coverImageUrl) {
      await deleteImageByUrl(existing.coverImageUrl);
    }
    data.coverImageUrl = await uploadImage((req as any).file, 'marketplace/articles');
  }

  const { data: article, error } = await supabase
    .from('Article')
    .update(data)
    .eq('id', existing.id)
    .select('*')
    .single();
  if (error) throw error;
  return res.json(article);
};

export const deleteArticle = async (req: Request, res: Response) => {
  const { data: existing, error: existingError } = await supabase
    .from('Article')
    .select('*')
    .eq('slug', req.params.slug)
    .maybeSingle();
  if (existingError) throw existingError;
  if (!existing) return res.status(404).json({ message: 'Not found' });

  if (existing.coverImageUrl) {
    await deleteImageByUrl(existing.coverImageUrl);
  }

  const { error } = await supabase.from('Article').delete().eq('id', existing.id);
  if (error) throw error;
  return res.json({ message: 'Deleted' });
};
