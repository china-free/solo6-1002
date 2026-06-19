var LEVELS = [
    {
        id: 1,
        title: "初学乍练",
        manuscript: "Helo Wold",
        correctText: "Hello World",
        hint: "注意字母的顺序，每个字都是反向的哦",
        rows: 2,
        cols: 20,
        inventory: {
            "H": 2, "e": 3, "l": 4, "o": 3, "W": 1, "r": 2, "d": 2,
            " ": 5
        }
    },
    {
        id: 2,
        title: "印刷入门",
        manuscript: "The qick brown fx",
        correctText: "The quick brown fox",
        hint: "缺少的字母可以用相似形状的字母替代吗？",
        rows: 2,
        cols: 25,
        inventory: {
            "T": 1, "h": 2, "e": 3, "q": 1, "i": 2, "c": 2, "k": 1,
            "b": 1, "r": 2, "o": 3, "w": 1, "n": 2, "f": 1, "x": 1,
            "u": 1, " ": 4
        }
    },
    {
        id: 3,
        title: "学徒考验",
        manuscript: "To be or not too be",
        correctText: "To be or not to be",
        hint: "莎士比亚的名句，注意拼写",
        rows: 2,
        cols: 25,
        inventory: {
            "T": 1, "o": 5, "b": 2, "e": 3, "r": 2, "n": 2, "t": 3,
            " ": 6
        }
    },
    {
        id: 4,
        title: "字短缺",
        manuscript: "I hav a dreem",
        correctText: "I have a dream",
        hint: "e不够用时，可以想想别的办法...",
        rows: 2,
        cols: 20,
        inventory: {
            "I": 1, "h": 2, "a": 3, "v": 1, "e": 2, "d": 1, "r": 1, "m": 2,
            " ": 4
        }
    },
    {
        id: 5,
        title: "长句挑战",
        manuscript: "Al that gliters is not gold",
        correctText: "All that glitters is not gold",
        hint: "有些字母重复出现，注意合理分配",
        rows: 3,
        cols: 30,
        inventory: {
            "A": 1, "l": 4, "t": 5, "h": 2, "a": 2, "g": 2, "i": 3,
            "e": 2, "r": 2, "s": 3, "n": 2, "o": 3, "d": 1,
            " ": 7
        }
    },
    {
        id: 6,
        title: "巧妇难为",
        manuscript: "Whr ther is a wil ther is a wae",
        correctText: "Where there is a will there is a way",
        hint: "e和l都很紧张，用倒放的字母试试？",
        rows: 3,
        cols: 35,
        inventory: {
            "W": 2, "h": 3, "e": 4, "r": 4, "t": 3, "i": 4, "s": 3,
            "a": 3, "w": 2, "l": 2, "y": 1, " ": 9
        }
    },
    {
        id: 7,
        title: "排版艺术",
        manuscript: "Bauty is in the ye of the beholder",
        correctText: "Beauty is in the eye of the beholder",
        hint: "注意空格的使用，排版也是艺术",
        rows: 3,
        cols: 35,
        inventory: {
            "B": 1, "a": 2, "u": 1, "t": 4, "y": 2, "i": 2, "s": 2,
            "n": 1, "h": 3, "e": 6, "o": 3, "f": 1, "b": 2, "l": 1,
            "d": 1, "r": 1, " ": 8
        }
    },
    {
        id: 8,
        title: "印刷大师",
        manuscript: "Knowladge is powr",
        correctText: "Knowledge is power",
        hint: "最终挑战！运用你学到的所有技巧",
        rows: 2,
        cols: 25,
        inventory: {
            "K": 1, "n": 2, "o": 2, "w": 2, "l": 2, "a": 1, "d": 1,
            "g": 1, "e": 3, "i": 2, "s": 2, "p": 1, "r": 1,
            " ": 3
        }
    }
];
