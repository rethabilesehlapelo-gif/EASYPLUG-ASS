const yup = require("yup");

// Title is required and can't just be empty/whitespace.
// Description is optional. Completed defaults to false when creating.
const createTodoSchema = yup.object({
  title: yup
    .string()
    .trim()
    .required("A title is required for your todo \u{1F338}")
    .min(1, "Title cannot be empty"),
  description: yup.string().trim().nullable().notRequired(),
  completed: yup.boolean().notRequired().default(false),
});

const updateTodoSchema = yup.object({
  title: yup
    .string()
    .trim()
    .min(1, "Title cannot be empty")
    .notRequired(),
  description: yup.string().trim().nullable().notRequired(),
  completed: yup.boolean().notRequired(),
});

module.exports = { createTodoSchema, updateTodoSchema };
