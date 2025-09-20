import styles from "./ShortendURL.module.css";
import { useState } from "react";

const ShortendURL = () => {

    // const urls = "http://localhost:5000/api/urls";
    const [shortenedUrl, setShortenedUrl] = useState("");

    fetch("http://localhost:5000/api/urls")
    .then(res => res.json())
    .then(data => setShortenedUrl(data));
    console.log(shortenedUrl);

    const handleSubmit = (e) => {
        // Handle form submission
        e.preventDefault();
        const urls = e.target.elements[0].value;
        // Logic to shorten the URL
        // For demonstration, we'll just append "-short" to the original URL
        const shortenedUrl = urls + "-short";
        // Update state with the shortened URL
        const newUrl = { original: urls, shortened: shortenedUrl };
        urls.push(newUrl);
        setShortenedUrl([...shortenedUrl, newUrl]);

    }


    return (
      <>
        <h2 className={styles.heading}>Shorten your URL</h2>
        <div className={styles.container}>
          <form className={styles.form} onSubmit={handleSubmit()}>
            <input
              className={styles.urlInput}
              type="text"
              placeholder="Enter your URL here"
            ></input>
            <button className={styles.btn} type="submit">
              Shorten
            </button>
          </form>
        </div>
      </>
    );
}

export default ShortendURL;