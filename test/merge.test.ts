import { merge } from "../src/merge"

test("merge arrays", () => {

  const c1=[1,3,5]
  const c2=[2,4,6]
  const c3=[9,8,7]

  expect(merge(c1,c2,c3))
    .toEqual([1,2,3,4,5,6,7,8,9])

})