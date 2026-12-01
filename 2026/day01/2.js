const utils = require('../../utils');

((path, data = utils.readFile(path)) => {
    console.time();
    data = data.split(utils.LINE_BREAK);

    var storage = data.reduce((acc, cur) => {
        if (!acc[cur]) {
            acc[cur] = 0;
        }
        acc[cur]++;
        return acc;
    }, {});

    var result = Object.entries(storage)
        .sort((a, b) => a[1] - b[1])
        .slice(0, 3)
        .reduce((acc, cur) => acc * cur[0], 1);

    console.timeEnd();
    console.log(result);
})(process.argv[1]);
