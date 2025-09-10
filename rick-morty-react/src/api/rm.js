import axios from 'axios';

export const rm = axios.create({
    baseURL: "https://rickandmortyapi.com/api",
    timeout: 10000,
});

/**
 * GET /character
 * @param {object} opts
 * @param {number} opts.page
 * @param {string} opts.name
 * @param {string} opts.status  alive | dead | unknown
 */

export async function getCharacters({ page = 1, name = "", status = "" }) {
    const params = {};
    if (page) params.page = page;
    if (name) params.name = name;
    if (status) params.status = status;

    const { data } = await rm.get("/character", { params });
    return data;
    
}


export async function getCharacter(id) {
    const { data } = await rm.get(`/character/${id}`);
    return data;
}


export async function getLocation(id) {
    const { data } = await rm.get(`/location/${id}`);
    return data;
}


export async function getLocations({ page = 1, name = "" }) {
    const params = {};
    if (page) params.page = page;
    if (name) params.name = name;

    const { data } = await rm.get("/location", { params });
    return data;
}