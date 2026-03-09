-- Create Role Enum
DO $$ BEGIN
    CREATE TYPE "Role" AS ENUM ('ADMIN', 'DEALER_OWNER', 'DEALER_MANAGER', 'DEALER_SALES', 'DEALER_VIEWER', 'BUYER');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Create Dealer Status Enum
DO $$ BEGIN
    CREATE TYPE "DealerStatus" AS ENUM ('PENDING', 'ACTIVE', 'DISABLED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Create Dealer table (Dependency for User)
CREATE TABLE IF NOT EXISTS "Dealer" (
    "id" SERIAL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL UNIQUE,
    "logoUrl" TEXT,
    "description" TEXT,
    "phone" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "postcode" TEXT NOT NULL,
    "status" "DealerStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Create User table
CREATE TABLE IF NOT EXISTS "User" (
    "id" SERIAL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL UNIQUE,
    "password" TEXT NOT NULL,
    "role" "Role" NOT NULL,
    "dealerId" INTEGER REFERENCES "Dealer"("id") ON DELETE SET NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
