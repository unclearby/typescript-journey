type QueryType = 'Add' | 'Trick';

export function Query(query: QueryType): void;
export function Query(query: QueryType, description: string): void;
export function Query(query: QueryType, description?: string): void {
    if(description) {
        console.log("Has Description")
    } else if(query) {
        console.log(query);
    }

}

Query('Add', 'Hi')
Query('Add')