import { Contact } from "./contact.model";
import { IContact } from "./contact.interface";
import { QueryBuilder } from "../../utils/queryBuilder";
import { contactSearchableFields } from "./contact.constants";
import { AppError } from "../../errorHelpers/AppError";
import { StatusCodes } from "http-status-codes";

export const ContactService = {
  createContactMessage: async (payload: IContact) => {
    const contactMessage = await Contact.create(payload);

    return contactMessage;
  },

  getAllContactMessages: async (query: Record<string, string>) => {
    const contactQueryBuilder = new QueryBuilder(
      Contact.find(),
      query
    )
      .search(contactSearchableFields)
      .filter()
      .sort()
      .paginate()
      .fields();

    const [data, meta] = await Promise.all([
      contactQueryBuilder.build(),
      contactQueryBuilder.getMeta(),
    ]);

    return {
      data,
      meta,
    };
  },

  deleteContactMessage: async (id: string) => {
    const contactMessage = await Contact.findByIdAndDelete(id);

    if (!contactMessage) {
      throw new AppError(StatusCodes.NOT_FOUND, "Contact message not found");
    }

    return contactMessage;
  },
};