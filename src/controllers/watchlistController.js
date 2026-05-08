import  prisma  from '../config/db.js';

const addToWatchlist = async (req, res) => {
    const {movieId, status} = req.body;

    //verify if movie exist...
    const movie = await prisma.movie.findUnique({
        where: {
            id: movieId
        }
    });

    if (!movie) {
        return res.status(400).json({
            Error: "Movie Not Found"
        });
        
    }

    //check if movie already added to watchlist...
    const existingInWatchlist = await prisma.WatchlistItem.findUnique({
        where: {
            userId_movieId: {
                userId: req.user.id,
                movieId: movieId
            }
        }
    });

    if (existingInWatchlist) {
        return res.status(400).json({
            Error: "Movie already in the watchlist"
        });
        
    }

    //then creating a watchlist...
    const watchlistItem = await prisma.WatchlistItem.create({
        data: {
            userId: req.user.id,
            movieId,
            status: status || "PLANNED"
        }
    });

    res.status(201).json({
        message: "Successful",
        data: {
            watchlistItem
        }
    });
    
};


const updateWatchlistItem = async (req, res) => {
    const { status } = req.body;

    //find watchlist Item and verify ownership
    const watchlistItem = await prisma.WatchlistItem.findUnique({
        where: {
            id: Number(req.params.id)
        }
    });


    if (!watchlistItem) {
        return res.status(404).json({
            Error: "Watchlist Item Not Found"
        });
    }


    //Ensuer only the Owner can delete
    if ( watchlistItem.userId !== req.user.id) {
        return res.status(403).json({
            Error: "Not Allow to update this Item"
        }); 
    }

    //build update data
    const updateData = {};
    if (status !== undefined) updateData.status = status.toUpperCase();

    //update watchlist item
    const updateItem = await prisma.WatchlistItem.update({
        where: {
            id: Number(req.params.id)
        },

        data: updateData
    });

    res.status(200).json({
        status: "Success",
        data: {
            watchlistItem: updateItem
        }
    });
    
}


const removeFromWatchlist = async (req, res) => {

    // find watchlist Item and verify ownersip
    const watchlistItem = await prisma.WatchlistItem.findUnique({
        where: {
            id: Number(req.params.id)
        }
    });

    if (!watchlistItem) {
        return res.status(404).json({
            Error: "Watchlist Item Not Found"
        });
    }

    //Ensuer only the Owner can delete
    if ( watchlistItem.userId !== req.user.id) {
        return res.status(403).json({
            Error: "Not Allow to update this Item"
        });
        
    }

    await prisma.WatchlistItem.delete({
        where: {
            id: Number(req.params.id)
        }
    });

    res.status(200).json({
        status: "Success",
        message: "Movie Romove from watchlist"
    });
    
};


export {
    addToWatchlist,
    removeFromWatchlist,
    updateWatchlistItem
}