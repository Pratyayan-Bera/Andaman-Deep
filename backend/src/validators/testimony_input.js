const zod = require('zod');

const createTestimony = zod.object({
    name:zod.string().min(1),
    location:zod.string().min(1),
    rating:zod.number().min(1).max(5),
    text:zod.string().min(1),
    image:zod.string().url()
})

module.exports={
    createTestimony
}