const words = ['a student', 'a programmer', 'a gym rat?', 'hungarian'];
let part;
let i = 0;
let offset = 0;
const len = words.length;
let forwards = true;
let skip_count = 0;
const skip_delay = 40;
const speed = 100;

let intervalId = null;

const wordflick = function () {
    if (intervalId) clearInterval(intervalId);

    intervalId = setInterval(function () {
        if (forwards) {
            if (offset >= words[i].length) {
                skip_count++;
                if (skip_count === skip_delay) {
                    forwards = false;
                    skip_count = 0;
                }
            }
        } else {
            if (offset === 0) {
                forwards = true;
                i++;
                offset = 0;
                if (i >= len) {
                    i = 0;
                }
            }
        }

        part = words[i].substr(0, offset);

        if (skip_count === 0) {
            offset += forwards ? 1 : -1;
        }

        $('.skills-changing').text(part);
    }, speed);
};

$(document).ready(function () {
    wordflick();
});