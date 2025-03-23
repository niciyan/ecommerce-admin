# react downgrade

```
npm i --save react@18 react-dom@18
npm i --save @types/react@18 @types/react-dom@18

npm i --save next@14
```

# AletModal の注意点

AlertModal でボタンを押した時、Modal が閉じると画面が操作できなくなる。
DropdownMenu から AlertModal の ON・OFF を操作することが原因となっている。

# MySQL Query Profiling

https://www.prisma.io/dataguide/mysql/reading-and-querying-data/optimizing-slow-queries
