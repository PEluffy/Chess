var express = require("express");
var router = express.Router();

/* GET home page. */
router.get("/", function (req, res, next) {
  // function topK(list, k) {
  //   //short the list
  //   //get the List(List.lengnt-k-1)

  //   list.sort((a, b) => a - b);
  //   console.log(list.length);
  //   return list[list.length - k - 1];
  // }
  // console.log(topK([5, 1, 9, 12, 55, 66], 3));

  // function flatten(list) {
  //   let result = [];
  //   list.forEach((item) => {
  //     if (Array.isArray(item)) {
  //       result = result.concat(flatten(item));
  //     } else {
  //       result.push(item);
  //     }
  //   });
  //   return result;
  // }
  // const nested = [1, [2, [3, 4], 5], 6, [7]];
  // console.log(flatten(nested));

  res.render("index", {
    title: "Chess Board",
    pov: "white",
  });
});

router.get("/news", function (req, res, next) {
  res.render("news", { title: "Chess news" });
});

module.exports = router;
