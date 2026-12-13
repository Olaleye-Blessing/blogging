import { z } from "zod";
import { requestAsync } from "../utils/request";
import { sendPaginatedResponse, sendResponse } from "../utils/response";
import { parseData } from "../lib/validate";
import { createDbTag, getAllDbTags } from "../respositories/tag";
import { paginationSchema } from "../utils/pagination";

const tagBaseSchema = z.object({
	name: z
		.string({ error: "Name is required!" })
		.trim()
		.min(1, "Name is required")
    .max(30, "Max of 30 characters")
		.toLowerCase(),
});

const createTagSchema = tagBaseSchema.pick({ name: true });
const getTagsSchema = z
	.object({ name: z.string().optional() })
	.extend(paginationSchema.shape);

export const create = requestAsync(async (req, res) => {
	const tag = await createDbTag(parseData(createTagSchema, req.body || {}));

	sendResponse({
		data: { tag },
		res,
		status: 201,
	});
});

export const getAll = requestAsync(async (req, res, next) => {
	const query = parseData(getTagsSchema, req.query);

	const { tags, total } = await getAllDbTags(query);

	sendPaginatedResponse({
		data: tags,
		pagination: { ...query },
		total,
		res,
	});
});
