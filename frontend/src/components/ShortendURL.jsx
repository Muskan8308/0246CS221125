import styles from "./ShortendURL.module.css";
import { useState } from "react";

const ShortendURL = () => {

    // // const urls = "http://localhost:5000/api/urls"; 
    // const [shortenedUrl, setShortenedUrl] = useState("");

    // fetch("http://localhost:8080/api/urls") 
    //     .then(response => response.json())
    //     .then(data => {
    //         setShortenedUrl(data);
    //     });

    // const handleSubmit = (e) => {
    //     // Handle form submission
    //     // e.preventDefault();

    //     const urls = e.target.value;
    //     console.log(urls);
    //     if (!urls) {
    //         alert("Please enter a valid URL");
    //         return;
    //     }
    //     // Logic to shorten the URL
    //     // For demonstration, we'll just append "-short" to the original URL
    //     const shortenedUrl = urls + "-short";
    //     console.log(shortenedUrl);
    //     // Update state with the shortened URL
    //     const newUrl = { original: urls, shortened: shortenedUrl };
    //     urls.push(newUrl);
    //     setShortenedUrl([...shortenedUrl, newUrl]);


    // }


    return (
      <>
        <h2 className={styles.heading}>Shorten your URL</h2>
        <div className={styles.container}>
          <form className={styles.form} >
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