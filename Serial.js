const { SerialPort, ReadlineParser } = require('serialport');
const { exec } = require('child_process');

const COM_PORT = 'COM6'; //change to your COM port
const BAUD_RATE = 9600;

const port = new SerialPort({ path: COM_PORT, baudRate: BAUD_RATE });
const parser = new ReadlineParser();

port.pipe(parser);

parser.on("data", (line) => {
    exec('C:\\Users\\stol3n_g80\\Documents\\AutoHotkey\\ParentDectector.ahk'); //change to your autohotkey file location
    console.log(line);
});
