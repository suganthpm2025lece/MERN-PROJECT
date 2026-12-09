const {add,sub,mul,div} = require('./calculator');


describe("calculator Test",()=>{

test("Add 2 Number",()=>{
    expect(add(10,20)).toBe(30);
})
test("Sub 2 Number",()=>{
    expect(sub(10,20)).toBe(-10);
})
test("Mul 2 Number",()=>{
    expect(mul(10,20)).toBe(200);
})
test("Div 2 Number",()=>{
    expect(div(10,20)).toBe(0.5);
})
});
test ('check Array',()=>{
const course = ['react','express','mongoDb'];


expect(course).toContain('react')
})

test ('check String',()=>{



expect('react Library').toContain('react');
})

test ('check values',()=>{
    expect(null).toBeNull();
    expect(undefined).toBeUndefined();
    expect(true).toBeTruthy();
    expect(false).toBeFalsy();
    expect(10).toEqual(10);
    expect(0.3).toBe(0.3);
})