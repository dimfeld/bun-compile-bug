import { createTwoFilesPatch } from 'diff';
const msg = createTwoFilesPatch('a.ts', 'b.ts', 'a', 'b');

// importing this way works fine
// import * as diff from 'diff';
// const msg = diff.createTwoFilesPatch('a.ts', 'b.ts', 'a', 'b');

console.log(msg);
