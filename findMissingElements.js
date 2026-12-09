/*You are given an integer array nums consisting of unique integers.

Originally, nums contained every integer within a certain range. However, some integers might have gone missing from the array.

The smallest and largest integers of the original range are still present in nums.

Return a sorted list of all the missing integers in this range. If no integers are missing, return an empty list.
Example 1:
Input: nums = [1,4,2,5]

Output: [3]
Explanation:

The smallest integer is 1 and the largest is 5, so the full range should be [1,2,3,4,5]. Among these, only 3 is missing.*/
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findMissingElements = function (nums) {
    //ordenar array opcion 1 max y min
    //opcion 2 busqueda lineal para max y min y  convetir a map
    let min = nums[0];
    let max = nums[0];
    const values = new Set();
    for (let i = 0; i < nums.length; i++) {
        values.add(nums[i]);
        if (nums[i]> max) {
            max = nums[i];
        }
        if (nums[i] <min) {
            min = nums[i];
        }
    }
    //diferencia (max-min)-1 , comparar con length de nums
    let result = [];
    for (let i = min + 1; i < max; i++) {
        if (!values.has(i)) {
            result.push(i);
        }
    }
    return result;
};

console.log(findMissingElements([1, 4, 2, 5]));