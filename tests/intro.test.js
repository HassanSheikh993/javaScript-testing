import {describe,test,it,expect} from "vitest";
import { checkEvenOdd, fizzBuzz, max, maxElement, reverseString } from "../src/intro";

// describe('max',()=>{
//     it('should return the first argument if it is greater', ()=>{
//        //Arrange – set up your data & variables.
//         const a = 2;
//         const b = 1;

//         //Act – run the function or code you’re testing.
//         const result = max(a,b);

//         //Assert – check the result against expectations.
//         expect(result).toBe(2)
//     })

    
// })

// describe("fizzBuzz",()=>{
// it("divisible by both 3 and 5" , ()=>{
//         expect(fizzBuzz(15)).toBe("FizzBuzz")
//     })
// it("divisible by only 3",()=>{
//     expect(fizzBuzz(3)).toBe("Fizz")
// })    
// it("divisible by only 5",()=>{
//     expect(fizzBuzz(5)).toBe("Buzz")
// })   

// })


// describe("checkEvenOdd", ()=>{
//     it("should return true for even",()=>{
//         expect(checkEvenOdd(2)).toBe(true)
//     })
//      it("should return false for odd",()=>{
//         expect(checkEvenOdd(11)).toBe(false)
//     })
//      it("should return true for even",()=>{
//         expect(checkEvenOdd(44)).toBe(true)
//     })
// })

// describe("reverseString", ()=>{
//     it("Reverse a string",()=>{
//         expect(reverseString("hassan")).toBe("nassah")
//     })
// })

describe("maxElement",()=>{
    it("MAX element in array",()=>{
        expect(maxElement([9,2,44,5,6,9,1,0])).toBe(44)
    })
})