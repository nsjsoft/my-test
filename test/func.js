let group = {
  title : 'nsj',
  students: ['보라'],
  title2 : this.title,
  title3() {
    console.log(this.title);
  }
};

console.log(group.title2);
group.title3();