import { pool } from "../configs/pg";
import { Pagination } from "../utils/pagination";

interface TagDb {
	id: string;
	name: string;
	created_at: string;
}

interface Filter extends Partial<Pick<TagDb, "name">> {}

const buildWhere = (filter: Filter) => {
	const params = [];
	const where = [];

	if (filter.name) {
		params.push(`%${filter.name}%`);
		where.push(`name ILIKE $${params.length}`);
	}

	return {
    where: where.length > 0 ? `WHERE ${where.join(" AND ")}` : "",
		params,
	};
};

export const createDbTag = async (
	tag: Pick<TagDb, "name">,
): Promise<TagDb | null> => {
	const r = await pool.query<TagDb>(
		`
    INSERT INTO tags (name)
    VALUES ($1)
    RETURNING *
    `,
		[tag.name],
	);

	return r.rows?.[0] ?? null;
};

export const getAllDbTags = async ({
	page,
	perPage,
	...filter
}: Filter & Pagination) => {
	const builder = buildWhere(filter);

	const [rows, counts] = await Promise.all([
		pool.query<TagDb>(
			`
      SELECT *
      FROM tags
      ${builder.where}
      ORDER BY created_at DESC
      LIMIT $${builder.params.length + 1}
      OFFSET $${builder.params.length + 2}
      `,
			[...builder.params, perPage, (page - 1) * perPage],
		),
		pool.query(
			`
      SELECT COUNT(*) AS total
      FROM tags
      ${builder.where}
      `,
			builder.params,
		),
	]);

	return {
		tags: rows.rows,
		total: Number(counts.rows[0].total),
	};
};
