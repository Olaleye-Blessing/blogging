import { type Response } from "express";
import { Pagination } from "./pagination";

export const sendResponse = <Data>({
	data,
	res,
	status = 200,
}: {
	data: Data;
	res: Response;
	status?: number;
}) => {
	res.status(status).json({
		status: "success",
		data,
	});
};

export const sendPaginatedResponse = <Data extends Array<unknown>>({
	data,
	res,
	pagination,
	total,
}: {
	data: Data;
	res: Response;
	pagination: Pagination;
	total: number;
}) => {
	sendResponse({
		data: {
			data,
			metadata: {
				page: pagination.page,
				perPage: pagination.perPage,
				count: data.length,
				total,
			},
		},
		res,
		status: 200,
	});
};
