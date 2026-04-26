const express = require("express");

const app = express();

function parseNums(nums) {
  if (!nums) {
    throw new Error("nums are required");
  }

  const strNums = nums.split(",");
  const numsArr = [];

  for (let str of strNums) {
    const num = Number(str);

    if (Number.isNaN(num)) {
      throw new Error(`${str} is not a number`);
    }

    numsArr.push(num);
  }

  return numsArr;
}

app.get("/", function (req, res) {
  return res.send("Calculator app is running");
});

// mean
app.get("/mean", function (req, res) {
  try {
    const numsArr = parseNums(req.query.nums);

    let total = 0;

    for (let num of numsArr) {
      total += num;
    }

    const mean = total / numsArr.length;

    return res.json({
      operation: "mean",
      value: mean,
    });
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
});

//median
app.get("/median", function (req, res) {
  try {
    const numsArr = parseNums(req.query.nums);

    const sorted = [...numsArr].sort((a, b) => a - b);

    const middleIndex = Math.floor(sorted.length / 2);

    let median;

    if (sorted.length % 2 === 1) {
      median = sorted[middleIndex];
    } else {
      median = (sorted[middleIndex - 1] + sorted[middleIndex]) / 2;
    }

    return res.json({
      operation: "median",
      value: median,
    });
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
});

//mode
app.get("/mode", function (req, res) {
  try {
    const numsArr = parseNums(req.query.nums);

    const counts = {};

    for (let num of numsArr) {
      counts[num] = (counts[num] || 0) + 1;
    }

    let maxCount = 0;
    let mode;

    for (let key in counts) {
      const val = counts[key];

      if (val > maxCount) {
        maxCount = val;
        mode = Number(key);
      }
    }

    return res.json({
      operation: "mode",
      value: mode,
    });
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
});

//all
app.get("/all", function (req, res) {
  try {
    const numsArr = parseNums(req.query.nums);
    // mean
    let total = 0;
    for (let num of numsArr) {
      total += num;
    }
    const mean = total / numsArr.length;

    // median
    const sorted = [...numsArr].sort((a, b) => a - b);
    const middleIndex = Math.floor(sorted.length / 2);
    let median;
    if (sorted.length % 2 === 1) {
      median = sorted[middleIndex];
    } else {
      median = (sorted[middleIndex - 1] + sorted[middleIndex]) / 2;
    }

    // mode
    const counts = {};

    for (let num of numsArr) {
      counts[num] = (counts[num] || 0) + 1;
    }
    let maxCount = 0;
    let mode;
    for (let key in counts) {
      const val = counts[key];
      if (val > maxCount) {
        maxCount = val;
        mode = Number(key);
      }
    }

    return res.json({
      operation: "all",
      mean: mean,
      median: median,
      mode: mode,
    });
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
});

app.listen(3000, function () {
  console.log("Server is running on port 3000");
});
