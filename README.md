# 如何使用wasm文件——demo

## 创建cpp文件

创建的cpp文件在public公共目录下，直接通过`const response = await fetch("/change.wasm");`的形式引入
或者放到src目录下进行管理，使用`new URL('./path', import.meta.url)`的形式进行引入

## 编译cpp文件

brew install emscripten
使用以下命令编译cpp文件，
`emcc change.cpp -O3 --no-entry -s STANDALONE_WASM -s EXPORTED_FUNCTIONS="['_add','_multiply']" -o change.wasm`

| 参数 |  作用  |
|:-----|:--------:|
| 03   | 优化编译产物 |
| --no-entry / -s NO_ENTRY=1   |  不需要main函数入口，（默认要求有main函数）  |
| -s STANDALONE_WASM   | 生成可独立加载的.wasm文件 |
| -s EXPORTED_FUNCTIONS="['_add','_multiply']"   | 导出函数名供js调用 |
| -o change.wasm   | 输出纯wasm文件，无.js glue |

## 导入.wasm

/src/utils/wasmLoader.js

## 使用导出后的wasm函数

App.vue
