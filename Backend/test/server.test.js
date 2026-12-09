const request = require ('supertest');

const app = require('../app');

describe("Server Route Check",()=>{
    test("Get Route Test",async()=>{
    const response = await request(app).get('/')
expect(response.statusCode).toBe(200)
})
test("Post Route Test",async()=>{
    const response = await request(app).post('/')
expect(response.statusCode).toBe(200)
})
test("Put Route Test",async()=>{
    const response = await request(app).put('/')
expect(response.statusCode).toBe(200)
})
test("Delete Route Test",async()=>{
    const response = await request(app).delete('/')
expect(response.statusCode).toBe(200)
})
})