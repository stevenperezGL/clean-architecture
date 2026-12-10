import { ZodError } from "zod";
import { zodExtractFirstMessage } from "../zod/zod-extract-message.ts";

export type MessageType = "Error" | "Warning" | "Info";

export class RentACarMessage {
	constructor(readonly msgType: MessageType, readonly domain: string, readonly identifier: string, readonly msg: string) {}

	name(): string {
		return `[${this.msgType}]: ${this.domain}->${this.identifier}`;
	}

	message(): string {
		return this.msg;
	}
}

export class RentACarError extends Error {
	constructor(message: string, name: string) {
		super(message);
		this.name = name;
	}

	static fromRentACarMessage(msg: RentACarMessage): RentACarError {
		return new RentACarError(msg.message(), msg.name());
	}

	static fromZodError(domain: string, identifier: string, zodError: ZodError): RentACarError {
		const firstErrorMessage = zodExtractFirstMessage(zodError);
		const error = new RentACarMessage("Error", domain, identifier, firstErrorMessage);

		return new RentACarError(error.message(), error.name());
	}
}