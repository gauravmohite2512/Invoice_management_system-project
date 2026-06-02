
const FormatedDateComponent = ({ date }) => {
    const dateTime = new Date(date);
    dateTime.setHours(dateTime.getHours() + 5);
    dateTime.setMinutes(dateTime.getMinutes() + 30)
    const day = String(dateTime.getDate()).padStart(2, '0');
    const month = dateTime.toLocaleString('default', { month: 'short' });
    const year = dateTime.getFullYear();
    return `${day} ${month} ${year} ${dateTime.toLocaleTimeString('en-US', { timeZone: 'UTC' })}`;
}

export default FormatedDateComponent;