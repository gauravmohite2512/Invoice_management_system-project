

const FormatedDateComponent2 = ({ date }) => {
    const dateTime = new Date(date);
    const day = String(dateTime.getDate()).padStart(2, '0');
    const month = dateTime.toLocaleString('default', { month: 'short' });
    const year = dateTime.getFullYear();
    return `${day} ${month} ${year}`;
}

export default FormatedDateComponent2;