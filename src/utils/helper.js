// src/utils/helper.js


// ========================
// Format Date
// ========================

export const formatDate = (date) => {

    if (!date)
        return "";

    return new Date(date)
        .toLocaleDateString(
            "en-IN"
        );
};


// ========================
// Format Date Time
// ========================

export const formatDateTime = (date) => {

    if (!date)
        return "";

    return new Date(date)
        .toLocaleString(
            "en-IN"
        );
};


// ========================
// Generate Serial Number
// ========================

export const serialNumber = (
    page,
    limit,
    index
) => {

    return (
        ((page - 1) * limit)
        + index
        + 1
    );
};


// ========================
// Image URL
// ========================

export const getImageUrl = (
    image
) => {

    if (!image)
        return "/images/no-image.jpg";

    return `http://localhost:5000/uploads/${image}`;
};


// ========================
// Youtube Embed URL
// ========================

export const getYoutubeEmbed = (
    url
) => {

    if (!url)
        return "";

    const videoId =
        url.split("v=")[1];

    return videoId
        ? `https://www.youtube.com/embed/${videoId}`
        : "";
};


// ========================
// Trim Text
// ========================

export const trimText = (
    text,
    length = 100
) => {

    if (!text)
        return "";

    return text.length > length
        ? text.substring(
            0,
            length
          ) + "..."
        : text;
};


// ========================
// Search Filter
// ========================

export const filterSearch = (
    list,
    keyword
) => {

    if (!keyword)
        return list;

    return list.filter(
        item =>
            JSON.stringify(item)
                .toLowerCase()
                .includes(
                    keyword.toLowerCase()
                )
    );
};


// ========================
// Is Empty
// ========================

export const isEmpty = (
    value
) => {

    return (
        value === null ||
        value === undefined ||
        value === ""
    );
};


// ========================
// Convert To Title Case
// ========================

export const titleCase = (
    text
) => {

    if (!text)
        return "";

    return text
        .toLowerCase()
        .replace(
            /\b\w/g,
            char => char.toUpperCase()
        );
};