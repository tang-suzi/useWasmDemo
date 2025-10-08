export async function loadWasm() {
  const response = await fetch(
    new URL("./../assets/change.wasm", import.meta.url)
  );
  const bytes = await response.arrayBuffer();
  const { instance } = await WebAssembly.instantiate(bytes, {});
  return instance.exports;
}
