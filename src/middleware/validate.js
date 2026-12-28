import { sendError } from "../utils/apiResponse.js";

export function validate(schema, source = "body") {
  return (req, res, next) => {
    const parsed = schema.safeParse(req[source]);

    if (!parsed.success) {
      const errors = parsed.error.issues.map((issue) => ({
        field: issue.path.join(".") || source,
        message: issue.message,
      }));
      return sendError(res, "Validation failed.", 400, errors);
    }

    req[source] = parsed.data;
    return next();
  };
}
