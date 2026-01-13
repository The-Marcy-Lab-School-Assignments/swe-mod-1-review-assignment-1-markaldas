const uniqueNames = (names) => {
    return names.reduce((result, name) => {
        let exist = name.toLowerCase();

        let alreadyExist = result.some(storedName => storedName.toLowerCase() === exist)

        if (!alreadyExist) {
            result.push(name);
        }

        return result;
    }, [])
}

console.log(uniqueNames(["Maya", "Carlos", "maya", "sarah", "CARLOS"]));
// ["Maya", "Carlos", "sarah"]

console.log(uniqueNames(["ALEX", "Alex", "alex", "AlEx"]));
// ["ALEX"]

