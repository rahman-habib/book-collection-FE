// src/services/api.js

import axios from "axios";
// import dotenv from "dotenv"
// dotenv.config();

// require('dotenv').config()

const API_URL = import.meta.env.VITE_API_URL;

// ================= AUTH APIs =================

// Login
export const login = async (data) => {
  try {
    const response = await axios.post(
      `${API_URL}/auth/login`,
      data,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error("Login Error:", error);

    throw (
      error.response?.data || {
        message: "Login failed",
      }
    );
  }
};

// Signup
export const signUp = async (data) => {
  try {
    const response = await axios.post(
      `${API_URL}/auth/signup`,
      data,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error("Signup Error:", error);

    throw (
      error.response?.data || {
        message: "Signup failed",
      }
    );
  }
};

// ================= BOOK APIs =================

// Get all books
export const getBooks = async (token) => {
  try {
    const response = await axios.get(
      `${API_URL}/books`,
      {
        headers: {
          Authorization: ` ${token}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error("Get Books Error:", error);

    throw (
      error.response?.data || {
        message: "Failed to fetch books",
      }
    );
  }
};

// Get single book
export const getBookById = async (id, token) => {
  try {
    const response = await axios.get(
      `${API_URL}/books/${id}`,
      {
        headers: {
          Authorization: ` ${token}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error("Get Book Error:", error);

    throw (
      error.response?.data || {
        message: "Failed to fetch book",
      }
    );
  }
};

// Create book
export const createBook = async (bookData, token) => {
  try {
    const response = await axios.post(
      `${API_URL}/books`,
      bookData,
      {
        headers: {
          Authorization: ` ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error("Create Book Error:", error);

    throw (
      error.response?.data || {
        message: "Failed to create book",
      }
    );
  }
};