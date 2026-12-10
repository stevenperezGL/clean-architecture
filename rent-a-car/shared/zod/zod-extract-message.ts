import { ZodError } from "zod";

export function zodExtractFirstMessage(zodError: ZodError): string {
	return zodError?.issues[0]?.message ?? "MISSING_ERROR_MESSAGE";
}