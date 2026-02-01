/** Generic Constraints with Indexed Access Types */
interface Party {
    PartyId: string;
    PartyDescription: string;
    PartyCreator: string;
    PartyStartedAt: Date;
}

interface Event {
    EventId: string;
    EventDescription: string;
    EventCreator: string;
    EventStartedAt: Date;
}

interface EventAndParty {
    Event: Event;
    Party: Party & {
        EventEndedAt: Date
    }
}

export function TypesProps<E extends keyof EventAndParty>(Key: E, Type: EventAndParty[E]) {
    if(Type && Key) return;
}