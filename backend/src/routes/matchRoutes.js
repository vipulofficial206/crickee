const express = require('express');
const axios = require('axios');
const router = express.Router();

const API_KEY = process.env.CRICKET_API_KEY || '3f1ce9f8-4e5a-487c-8814-43a74acadd71';
const BASE_URL = 'https://api.cricapi.com/v1';

// Simple in-memory cache
const cache = {
    series: { data: null, lastFetched: 0 },
    recent: { data: null, lastFetched: 0 }
};
const SERIES_CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours (series rarely change)
const MATCH_CACHE_DURATION = 3 * 60 * 60 * 1000;   // 3 hours (balance freshness with API limits)

// Get active series
router.get('/series', async (req, res) => {
    try {
        const now = Date.now();
        if (cache.series.data && (now - cache.series.lastFetched < SERIES_CACHE_DURATION)) {
            console.log('Returning cached series data');
            return res.json(cache.series.data);
        }

        console.log('Fetching series from CricAPI...');
        const response = await axios.get(`${BASE_URL}/series`, {
            params: { apikey: API_KEY, offset: 0 }
        });
        
        if (response.data.status !== 'success') {
            return res.status(400).json({ message: 'API Error: ' + (response.data.reason || response.data.message) });
        }
        
        const seriesData = response.data.data || [];
        cache.series = { data: seriesData, lastFetched: now };
        res.json(seriesData);
    } catch (err) {
        console.error('Series Fetch Error:', err.message);
        res.status(500).json({ message: 'Error fetching series', error: err.message });
    }
});

// Get matches for yesterday, today, tomorrow
router.get('/recent', async (req, res) => {
    try {
        const now = Date.now();
        if (cache.recent.data && (now - cache.recent.lastFetched < MATCH_CACHE_DURATION)) {
            console.log('Returning cached recent matches');
            return res.json(cache.recent.data);
        }

        console.log('Fetching recent matches from CricAPI...');
        const response = await axios.get(`${BASE_URL}/currentMatches`, {
            params: { apikey: API_KEY, offset: 0 }
        });

        if (response.data.status !== 'success') {
            return res.status(400).json({ message: 'API Error: ' + (response.data.reason || response.data.message) });
        }

        const matchData = response.data.data || [];
        cache.recent = { data: matchData, lastFetched: now };
        res.json(matchData);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching matches' });
    }
});

module.exports = router;
