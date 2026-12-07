async function run() {
  console.log("1");
  await Promise.resolve();
  console.log("2");
  await Promise.resolve();
  console.log("3");
}
run();
Promise.resolve().then(() => console.log("4"));
console.log("5");