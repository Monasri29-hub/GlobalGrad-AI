import { NextRequest, NextResponse } from 'next/server';
import { scholarships } from '@/lib/data/scholarships';

// Smart pattern matching for scholarship queries
function analyzeQuery(query: string) {
    const lowerQuery = query.toLowerCase();

    // Extract intent
    const intents = {
        findScholarships: /find|show|search|looking for|recommend|suggest/i.test(query),
        requirements: /requirement|document|need|eligibility|qualify/i.test(query),
        deadline: /deadline|when|date|apply by/i.test(query),
        coverage: /cover|funding|stipend|tuition|money|financial/i.test(query),
        help: /help|how|guide|assist/i.test(query),
    };

    // Extract entities
    const countries = ['usa', 'uk', 'germany', 'france', 'netherlands', 'sweden', 'norway', 'australia', 'canada', 'japan', 'korea', 'china', 'singapore'];
    const fields = ['computer science', 'engineering', 'business', 'medicine', 'ai', 'data science', 'machine learning'];
    const degrees = ['master', 'phd', 'doctorate', 'graduate'];

    const detectedCountry = countries.find(c => lowerQuery.includes(c));
    const detectedField = fields.find(f => lowerQuery.includes(f));
    const detectedDegree = degrees.find(d => lowerQuery.includes(d));

    return { intents, detectedCountry, detectedField, detectedDegree, lowerQuery };
}

// Search scholarships based on criteria
function searchScholarships(country?: string, field?: string) {
    let results = scholarships;

    if (country) {
        results = results.filter(s =>
            s.country.toLowerCase().includes(country) ||
            s.region.toLowerCase().includes(country)
        );
    }

    if (field) {
        results = results.filter(s =>
            s.field.some(f => f.toLowerCase().includes(field)) ||
            s.tags.some(t => t.toLowerCase().includes(field))
        );
    }

    return results.slice(0, 5); // Return top 5 matches
}

// Generate intelligent response
function generateResponse(query: string): string {
    const analysis = analyzeQuery(query);
    const { intents, detectedCountry, detectedField, detectedDegree } = analysis;

    // Find scholarships intent
    if (intents.findScholarships) {
        const results = searchScholarships(detectedCountry, detectedField);

        if (results.length > 0) {
            const scholarshipList = results.map(s => `• **${s.name}** (${s.country}) - ${s.coverage.description}`).join('\n');

            let response = `Great! I found ${results.length} scholarships`;
            if (detectedField) response += ` for ${detectedField}`;
            if (detectedCountry) response += ` in ${detectedCountry.toUpperCase()}`;
            response += `:\n\n${scholarshipList}\n\n`;
            response += `Visit the Scholarships page to see full details and apply!`;

            return response;
        } else {
            return `I couldn't find exact matches for your criteria, but we have 50+ scholarships available! Try browsing our Scholarships page or refine your search with different keywords.`;
        }
    }

    // Requirements intent
    if (intents.requirements) {
        if (query.toLowerCase().includes('fulbright')) {
            return `**Fulbright Scholarship Requirements:**\n\n• Bachelor's degree with strong academic record\n• U.S. citizenship\n• English proficiency (TOEFL/IELTS)\n• Statement of purpose\n• Letters of recommendation\n• Research proposal\n\nDeadline: October 12, 2024\n\nVisit the scholarship detail page for complete information!`;
        }

        if (query.toLowerCase().includes('chevening')) {
            return `**Chevening Scholarship Requirements:**\n\n• Bachelor's degree (2:1 honors or equivalent)\n• 2+ years work experience\n• Citizens of Chevening-eligible countries\n• English proficiency (IELTS 6.5+)\n• Leadership potential\n• Three references\n\nDeadline: November 7, 2024\n\nCheck the Scholarships page for more details!`;
        }

        return `Most scholarships require:\n\n• Bachelor's degree with good grades (3.0+ GPA)\n• English proficiency test (TOEFL/IELTS)\n• Statement of purpose\n• Letters of recommendation\n• CV/Resume\n• Academic transcripts\n\nSpecific requirements vary by scholarship. Browse our database to find detailed requirements for each program!`;
    }

    // Coverage intent
    if (intents.coverage) {
        return `Our scholarships offer comprehensive coverage including:\n\n✅ **Full tuition fees**\n✅ **Monthly stipend** (€800-€1,500)\n✅ **Health insurance**\n✅ **Travel allowance**\n✅ **Accommodation support**\n\nMost are 100% fully-funded! Check individual scholarship pages for exact coverage details.`;
    }

    // Deadline intent
    if (intents.deadline) {
        return `**Upcoming Deadlines:**\n\n• Fulbright (USA) - October 12, 2024\n• Chevening (UK) - November 7, 2024\n• DAAD (Germany) - November 15, 2024\n• Erasmus Mundus - January 15, 2025\n• Australia Awards - April 30, 2025\n\nVisit the Scholarships page to see all deadlines and set reminders!`;
    }

    // Default helpful response
    return `I'm here to help you find the perfect scholarship! I can assist with:\n\n🎓 **Finding scholarships** - Tell me your field and preferred country\n📋 **Requirements** - Ask about specific scholarship requirements\n💰 **Funding details** - Learn what's covered\n📅 **Deadlines** - Get important dates\n\nTry asking:\n• "Find me scholarships for Computer Science in Germany"\n• "What are the requirements for Chevening?"\n• "Show me fully-funded programs"\n\nHow can I help you today?`;
}

export async function POST(request: NextRequest) {
    try {
        const { messages } = await request.json();
        const lastMessage = messages[messages.length - 1];

        // Generate intelligent response based on pattern matching
        const assistantMessage = generateResponse(lastMessage.content);

        return NextResponse.json({
            message: assistantMessage,
        });
    } catch (error: any) {
        console.error('Chat Error:', error);

        return NextResponse.json(
            {
                error: 'Failed to process message',
                message: 'Sorry, I encountered an error. Please try again.'
            },
            { status: 500 }
        );
    }
}
