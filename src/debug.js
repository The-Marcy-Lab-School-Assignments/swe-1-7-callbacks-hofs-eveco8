const myEvery = (arr, callback) => {
  for (const value of arr) {
    if (!callback(value)) return false;
  }
  return true;
};

const sortUsersBy = (users, sortingCallback) => {
  return [...users].sort(sortingCallback);
};

const logEachName = (names) => {
  names.forEach((name, index, array) => {
    console.log(name, index, array)
  });
};

const logEachUserBio = (users) => {
  return users.forEach((user) => {
    console.log(user.bio)
});
};

module.exports = {
  myEvery,
  sortUsersBy,
  logEachName,
  logEachUserBio,
};
