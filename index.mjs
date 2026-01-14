import boxen from "boxen";

console.log(boxen('I am using my first external module!', {title: 'Hurrayy!', titleAlignment: 'center',borderStyle:'single'}))

console.log(boxen('I am using my first external module!', {padding: 1, margin: 1, borderStyle: 'singleDouble',title: 'Hurrayy!', titleAlignment: 'center'}));


console.log(boxen('I am using my first external module!', {padding: 1,title: 'Hurrayy!', titleAlignment: 'center',borderStyle:'classic'}));