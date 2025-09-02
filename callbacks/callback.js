import fs from 'fs';

fs.writeFile('input.txt', "This is input file data going to modified", (err, data) => {
    if(err) {
        console.log(err)
    }
    console.log("File created successfully");

    fs.readFile('input.txt', 'utf8', (err, data) => {
        if(err) {
            console.log("Error in reading input file", err)
        }
        console.log(data, "input file data");

        const modifyData = data.toUpperCase();

     fs.writeFile('output.txt', modifyData, (err) => {
        if(err) {
            console.log("Error in writing file", err);
        }
        console.log("Output file created Successfully");
     })
    })
})
