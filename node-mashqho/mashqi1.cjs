console.log("A");
async function run() {
  console.log("B");
  await Promise.resolve();
  console.log("C");
}
setTimeout(() => console.log("D"), 0);
run();
console.log("E");