# Product Search Service (LLM Inspired)

## Overview
This service provides an intent-based product search API inspired by LLM-style reasoning.

## Features
- REST APIs for product storage and search
- MongoDB as primary datastore
- In-memory fallback store
- Intent-aware ranking (Hinglish supported)
- Metadata-driven search

## APIs

### Create Product
POST /api/v1/product

### Update Metadata
PUT /api/v1/product/meta-data

### Search
GET /api/v1/search/product?query=sasta iphone

## LLM Design
This project simulates LLM behavior using:
- Intent extraction from query
- Weighted ranking logic
- Metadata-aware boosting

No external LLM API is used to keep the system lightweight.

## Setup
```bash
npm install
npm run start
