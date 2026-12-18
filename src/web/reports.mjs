export function reportHandler(service, defaults) {
    return (request,response)=>{
        const url=new URL(request.url,'http://127.0.0.1');
        let status=404, body={error:'Unknown route'};
        if (request.method==='GET'&&url.pathname==='/report') {
            try {
                const key=name=>url.searchParams.get(name)??defaults[name];
                body=service.report(key('tenant'),key('from'),key('to'));
                status=200;
            } catch(error) {
                body={error:error.message};
                status=400;
            }
        }
        response.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});
        response.end(JSON.stringify(body));
    };
}
