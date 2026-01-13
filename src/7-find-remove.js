/* 
Analyze the following code. Explain what happens when the function is called. Then, identify the bug and fix it.

<Your explanation goes here>
When the function is called the items array changes and it removes orange from the array when it shouldn't remove anything because the string grape is not in the array.
What you need to do to fix this issue is an if statement. Right now the index variable is -1 because indexOf() gives a -1 when it can't find the index of something. When -1 is input into splice() it removes the last element in the array. To fix this you need a if statement checking if index is greater than -1 and if it is then you can splice if not then just return the original element.   
*/
const findAndRemove = (arr, target) => {
  const index = arr.indexOf(target);
  if (index > -1) {
    arr.splice(index, 1);
  }
  return arr;
}

const items = ["apple", "banana", "orange"];
findAndRemove(items, "grape");
console.log(items); // This should print ["apple", "banana", "orange"]
