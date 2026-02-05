import { useEffect, useState } from 'react';

export const TodoDate = () => {
    const [dateTime, setDateTime] = useState("");

    //date and time

    // useEffect(() => {
    //     const now = new Date();
    //     const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    //     const formattedDateTime = now.toLocaleDateString(undefined, options);
    //     setDateTime(formattedDateTime);
    // }, []); 

    useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date();
            const date = now.toLocaleDateString();
            const time = now.toLocaleTimeString();
            setDateTime(`${date} - ${time}`)
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return(
        <h2 className='date-time'>{dateTime}</h2>
    )
}