import express, { type Request, type Response } from "express";
import { prisma } from "../lib/prismaClient.js";
import { hashPassword } from "../lib/hashingPassword.js";
import jwt from "jsonwebtoken";
import { z } from "zod";

const endPoint = "/";

const router = express.Router();
