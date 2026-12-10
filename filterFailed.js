function filterFailed(data, passScore = 60) {
  let failed = [];
  for (let student of data) {
    if (student.score < passScore) {
      failed.push(student.name);
    }
  }
  return failed;
}

module.exports = filterFailed;
