import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import './InfoBox.css';

export default function InfoBox({info}){

    const INIT_URL="https://images.unsplash.com/photo-1687158267365-3584c7966bc4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGNsb3VkeSUyMHdlYXRoZXIlMjBiZW5nYWx1cnV8ZW58MHx8MHx8fDA%3D";
    const HOT_URL="https://media.istockphoto.com/id/824800468/photo/sun-on-blue-sky-with-clouds.webp?a=1&b=1&s=612x612&w=0&k=20&c=Slo8PLbmJmONDCBRazEkAwLj1LEqLb8AGmG82uyW0uI=";
    const COLD_URL="https://images.unsplash.com/photo-1612208695882-02f2322b7fee?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const RAIN_URL="https://images.unsplash.com/photo-1565065524861-0be4646f450b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const CLOUDY_URL="";
    
 return(
    <div className="InfoBox">
        <div className='cardContainer'>
         <Card sx={{ width: 600 }}>
           <CardMedia
            sx={{ height: 300 }}
            image={info.humidity>80 ? RAIN_URL: info.temp > 15? HOT_URL:COLD_URL}
            title="green iguana"
            />
           <CardContent>
           <Typography gutterBottom variant="h5" component="div">
            {info.city} {info.humidity>80 ?<ThunderstormIcon/>: info.temp > 15? <SunnyIcon/>:<AcUnitIcon/>}
           </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
          <p>Temperature = {info.temp}&deg;C</p>
          <p>Weather = {info.weather}</p>
          <p>Humidity= {info.humidity}</p>
          <p>Maximum Temperature={info.tempMax}</p>
          <p>Minimum Temperature={info.tempMin}</p>
          <p>The Weather feels Like {info.feelslike}</p>
          </Typography>
          </CardContent>
         </Card>
       </div>
    </div>
 )
}