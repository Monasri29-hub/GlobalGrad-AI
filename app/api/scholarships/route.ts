import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

// Validation schema for query parameters
const scholarshipQuerySchema = z.object({
    country: z.string().optional(),
    field: z.string().optional(),
    degreeLevel: z.enum(['MASTERS', 'PHD', 'BOTH']).optional(),
    fundingType: z.enum(['FULL', 'PARTIAL']).optional(),
    search: z.string().optional(),
    page: z.string().optional(),
    limit: z.string().optional(),
});

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);

        // Parse and validate query parameters
        const query = scholarshipQuerySchema.parse({
            country: searchParams.get('country') || undefined,
            field: searchParams.get('field') || undefined,
            degreeLevel: searchParams.get('degreeLevel') || undefined,
            fundingType: searchParams.get('fundingType') || undefined,
            search: searchParams.get('search') || undefined,
            page: searchParams.get('page') || undefined,
            limit: searchParams.get('limit') || undefined,
        });

        // Pagination
        const page = parseInt(query.page || '1');
        const limit = parseInt(query.limit || '20');
        const skip = (page - 1) * limit;

        // Build filter conditions
        const where: any = {};

        if (query.country) {
            where.country = query.country;
        }

        if (query.field) {
            where.field = {
                contains: query.field,
                mode: 'insensitive'
            };
        }

        if (query.degreeLevel) {
            where.degreeLevel = query.degreeLevel;
        }

        if (query.fundingType) {
            where.fundingType = query.fundingType;
        }

        if (query.search) {
            where.OR = [
                { name: { contains: query.search, mode: 'insensitive' } },
                { provider: { contains: query.search, mode: 'insensitive' } },
                { description: { contains: query.search, mode: 'insensitive' } },
            ];
        }

        // Fetch scholarships with pagination
        const [scholarships, total] = await Promise.all([
            prisma.scholarship.findMany({
                where,
                skip,
                take: limit,
                orderBy: { deadline: 'asc' },
            }),
            prisma.scholarship.count({ where }),
        ]);

        return NextResponse.json({
            scholarships,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        });
    } catch (error) {
        console.error('Error fetching scholarships:', error);
        return NextResponse.json(
            { error: 'Failed to fetch scholarships' },
            { status: 500 }
        );
    }
}
