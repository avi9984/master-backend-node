import vine from "@vinejs/vine";

export const registerSchema = vine.object({
    name: vine.string(),
    email: vine.string().email(),
    password: vine.string().minLength(8).maxLength(32).confirmed()
})