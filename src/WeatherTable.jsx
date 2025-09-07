import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

export default function WeatherTable({ data }) {
  try {
    function createRows(data) {
      let rows = [];
      for (let i = 0; i < 24; i++) {
        rows = [
          ...rows,
          {
            humidity: data.humidity[i],
            temperature: data.temperature[i],
            time: data.time[i],
            windSpeed: data.windSpeed[i],
          },
        ];
      }
      return rows;
    }
    let rows = createRows(data);
    return (
      <>
      <h2>Here is the weather report of <b>{data.city.charAt(0).toUpperCase()+data.city.substring(1).toLowerCase()}</b> for {data.time[0].substring(0,10)} </h2>
      <p>latitude:<b>{data.lat}</b>, longitude: <b>{data.lon}</b>, timezone: <b>{data.timezone}</b></p>
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell align="right">Time&nbsp;(H)</TableCell>
                <TableCell align="right">Humidity</TableCell>
                <TableCell align="right">Temperature&nbsp;(C)</TableCell>
                <TableCell align="right">Windspeed&nbsp;(m/s)</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row) => (
                <TableRow
                  key={row.name}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell align="right">{row.time.substring(11)}</TableCell>
                  <TableCell align="right">{row.humidity}</TableCell>
                  <TableCell align="right">{row.temperature}</TableCell>
                  <TableCell align="right">{row.windSpeed}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </>
    );
  } catch (err) {
    return (
      <>
        <h3 style={{textAlign:'center'}}>Try searching for a location first</h3>
      </>
    );
  }
}
