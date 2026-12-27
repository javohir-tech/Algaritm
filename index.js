Array.prototype.last = function () {
    return this.length ? this.reverse()[0] : -1
};  


console.log([1, 2, 3].last())

